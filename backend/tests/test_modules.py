from fastapi.testclient import TestClient

from stubenplanning.main import app

client = TestClient(app)


def test_list_modules():
    response = client.get("/api/modules")
    assert response.status_code == 200
    modules = response.json()
    assert modules[0] == {
        "id": 1,
        "name": "Lighthouse",
        "status": "built",
        "width_studs": 16,
        "depth_studs": 16,
    }
    assert len({module["id"] for module in modules}) == len(modules)
    assert {module["status"] for module in modules} == {"planned", "built"}


def test_sample_is_read_only():
    response = client.post("/api/modules", json={"name": "Boatyard"})
    assert response.status_code == 405
