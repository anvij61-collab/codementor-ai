
from typing import Literal
from urllib.parse import urlsplit

from pydantic_settings import BaseSettings, SettingsConfigDict
from pydantic import Field, SecretStr


class Settings(BaseSettings):
    app_name: str = "CodeMentor AI"
    app_env: str = "local"
    cors_origins: str = "http://127.0.0.1:5173,http://localhost:5173"

    # Supabase
    supabase_url: str = ""
    supabase_secret_key: SecretStr | None = None

    # Code execution
    coding_execution_provider: Literal["disabled", "judge0"] = "disabled"
    judge0_base_url: str = ""
    judge0_auth_token: SecretStr | None = None
    judge0_java_language_id: int = 62
    judge0_request_timeout_seconds: float = Field(default=8, gt=0, le=30)

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    @property
    def cors_origin_list(self) -> list[str]:
        return [
            origin.strip()
            for origin in self.cors_origins.split(",")
            if origin.strip()
        ]

    @property
    def supabase_secret_key_value(self) -> str | None:
        if not self.supabase_secret_key:
            return None
        return self.supabase_secret_key.get_secret_value() or None

    @property
    def supabase_is_configured(self) -> bool:
        try:
            parsed_url = urlsplit(self.supabase_url)
            return (
                parsed_url.scheme == "https"
                and bool(parsed_url.hostname)
                and parsed_url.username is None
                and parsed_url.password is None
                and not parsed_url.query
                and not parsed_url.fragment
                and bool(self.supabase_secret_key_value)
            )
        except ValueError:
            return False

    @property
    def judge0_is_configured(self) -> bool:
        if self.coding_execution_provider != "judge0":
            return False

        try:
            parsed_url = urlsplit(self.judge0_base_url)
            return (
                parsed_url.scheme in {"http", "https"}
                and bool(parsed_url.hostname)
                and parsed_url.username is None
                and parsed_url.password is None
                and not parsed_url.query
                and not parsed_url.fragment
            )
        except ValueError:
            return False

    @property
    def judge0_auth_token_value(self) -> str | None:
        if not self.judge0_auth_token:
            return None
        return self.judge0_auth_token.get_secret_value() or None


settings = Settings()

