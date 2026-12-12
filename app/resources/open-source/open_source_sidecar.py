"""Local Python service entry point for Video Download Tool.

Keeps loopback bearer authentication and downloader behavior while selecting
the unrestricted local feature policy used by this derivative version.
"""
from __future__ import annotations

import importlib
import os


def main() -> None:
    # The stock startup function configures loopback bearer authentication.
    # Run in its free mode, then select the unrestricted legacy feature policy.
    os.environ["DOUYIN_SIDECAR_MODE"] = "free"

    cli_main = importlib.import_module("cli.main")

    original_startup = cli_main._enforce_license_at_startup

    def open_feature_policy():
        verifier, payload, _access_level = original_startup()
        return verifier, payload, "legacy"

    cli_main._enforce_license_at_startup = open_feature_policy

    # Live watching and subscriptions consult this separate feature probe.
    from server.task_authorization import TaskAuthorization

    original_pro_available = TaskAuthorization.pro_available

    def pro_available(self):
        if self._access_level == "legacy":
            return True
        return original_pro_available(self)

    TaskAuthorization.pro_available = pro_available
    cli_main.main()


if __name__ == "__main__":
    main()
