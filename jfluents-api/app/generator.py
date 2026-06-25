import json
import tempfile
from pathlib import Path
from typing import Any

from datamodel_code_generator import DataModelType, InputFileType, generate


def generate_pydantic_model(data: dict[str, Any], model_name: str = "GeneratedModel") -> str:
    json_input = json.dumps(data)

    with tempfile.TemporaryDirectory() as tmpdir:
        output_path = Path(tmpdir) / "model.py"
        generate(
            json_input,
            input_file_type=InputFileType.Json,
            output=output_path,
            output_model_type=DataModelType.PydanticV2BaseModel,
            class_name=model_name,
        )
        return output_path.read_text(encoding="utf-8")
