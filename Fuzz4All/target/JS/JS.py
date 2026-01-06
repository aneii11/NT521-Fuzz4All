import subprocess
from typing import List, Union

from Fuzz4All.target.target import FResult, Target
from Fuzz4All.util.Logger import LEVEL
from Fuzz4All.util.util import comment_remover


class JSTarget(Target):
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.SYSTEM_MESSAGE = "You are a JavaScript Fuzzer"
        if kwargs["template"] == "fuzzing_with_config_file":
            config_dict = kwargs["config_dict"]
            self.prompt_used = self._create_prompt_from_config(config_dict)
            self.config_dict = config_dict
        else:
            raise NotImplementedError

    def write_back_file(self, code: str):
        try:
            with open(
                "/tmp/temp{}.js".format(self.CURRENT_TIME), "w", encoding="utf-8"
            ) as f:
                f.write(code)
        except Exception:
            pass
        return "/tmp/temp{}.js".format(self.CURRENT_TIME)

    def wrap_prompt(self, prompt: str) -> str:
        return f"/* {prompt} */\n{self.prompt_used['separator']}\n{self.prompt_used['begin']}"

    def wrap_in_comment(self, prompt: str) -> str:
        return f"/* {prompt} */"

    def filter(self, code: str) -> bool:
        # Ensure generated code uses the targeted API if specified
        clean_code = code.replace(self.prompt_used["begin"], "").strip()
        clean_code = comment_remover(clean_code, "js")
        target_api = self.prompt_used.get("target_api", "")
        if target_api and target_api not in clean_code:
            return False
        return True

    def clean(self, code: str) -> str:
        return comment_remover(code, "js")

    def clean_code(self, code: str) -> str:
        code = code.replace(self.prompt_used["begin"], "").strip()
        code = comment_remover(code, "js")
        code = "\n".join([line for line in code.split("\n") if line.strip() != ""])
        return code

    def validate_individual(self, filename) -> (FResult, str):
        # Re-write the fuzzed code under a stable temp path and execute via d8
        try:
            with open(filename, "r", encoding="utf-8") as f:
                code = f.read()
        except Exception:
            code = ""
        self.write_back_file(code)
        try:
            # self.target_name can include flags (e.g., ".../d8 --maglev")
            cmd = f"{self.target_name} /tmp/temp{self.CURRENT_TIME}.js"
            exit_code = subprocess.run(
                cmd,
                shell=True,
                capture_output=True,
                encoding="utf-8",
                timeout=5,
                text=True,
            )
        except subprocess.TimeoutExpired:
            # Best-effort cleanup like other targets
            pname = f"'temp{self.CURRENT_TIME}'"
            subprocess.run(
                ["ps -ef | grep " + pname + " | grep -v grep | awk '{print $2}'"],
                shell=True,
            )
            subprocess.run(
                [
                    "ps -ef | grep "
                    + pname
                    + " | grep -v grep | awk '{print $2}' | xargs -r kill -9",
                ],
                shell=True,
            )
            return FResult.TIMED_OUT, "d8"

        if exit_code.returncode == 0:
            return FResult.SAFE, exit_code.stdout
        elif exit_code.returncode == 1:
            return FResult.FAILURE, exit_code.stderr
        else:
            return FResult.ERROR, exit_code.stderr
