"""Read-only API for a fictional harbor village."""

from typing import Literal

from fastapi import FastAPI
from pydantic import BaseModel, PositiveInt

app = FastAPI(title="StubenPlanning")


class Module(BaseModel):
    id: PositiveInt
    name: str
    status: Literal["planned", "built"]
    width_studs: PositiveInt
    depth_studs: PositiveInt


SAMPLE_MODULES = [
    Module(id=1, name="Lighthouse", status="built", width_studs=16, depth_studs=16),
    Module(id=2, name="Fish market", status="planned", width_studs=32, depth_studs=16),
    Module(id=3, name="Ferry pier", status="built", width_studs=8, depth_studs=24),
    Module(id=4, name="Boat shed", status="planned", width_studs=16, depth_studs=24),
    Module(
        id=5, name="Customs house", status="planned", width_studs=24, depth_studs=24
    ),
    Module(id=6, name="Sea wall", status="built", width_studs=32, depth_studs=8),
]


@app.get("/api/modules")
def list_modules() -> list[Module]:
    """List the sample project's footprints in build-plan order."""
    return SAMPLE_MODULES
