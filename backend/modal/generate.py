import modal

app = modal.App("generate")

image = modal.Image.debian_slim().uv_pip_install("fastapi[standard]")

outputs_volume = modal.Volume.from_name("videogen-outputs", create_if_missing=True)

@app.function(
    image=image,
    volumes={
        "/tmp/images": outputs_volume
    }
)
@modal.fastapi_endpoint(method="POST", docs=True)
def generate(prompt: str):
    from pathlib import Path

    print("Starting execution of generate function")
    model_cls = modal.Cls.from_name(app_name="sample-video", name="Model")

    print("Found model class, now calling its generate method")
    output_img = model_cls().generate.remote(prompt)

    print("Finished generating, now saving image")
    output_path = Path(f"/tmp/images")
    image_path = output_path / "image2.png"
    # output_path.mkdir(parents=True, exist_ok=True)
    # print(f"Current working directory: {Path.cwd().absolute()}")
    print("Create output path")
    image_path.write_bytes(output_img)

    print("Finished full execution")
