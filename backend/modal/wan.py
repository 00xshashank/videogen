import modal

app = modal.App("wan-sample")
wan_vol = modal.Volume.from_name("wan_vol", create_if_missing=True)
wan_repo = modal.Volume.from_name("wan_repo", create_if_missing=True)
video_outs = modal.Volume.from_name("video_outs", create_if_missing=True)

image = (
    modal.Image
        .from_registry("nvidia/cuda:12.8.1-devel-ubuntu22.04", add_python="3.11")
        .apt_install([
            "git",
            "build-essential",
            "libgl1",
            "libglib2.0-0",
            "libsm6",
            "libxext6",
            "libxrender1"
        ])
        .uv_pip_install([
            "huggingface_hub"
        ])
        .run_commands([
            # "git clone https://github.com/Wan-Video/Wan2.2.git /root/Wan2.2",
            # "hf download Wan-AI/Wan2.2-TI2V-5B --local-dir /root/Wan2.2-TI2V-5B"
        ], volumes={
            "/root/Wan2.2-TI2V-5B": wan_vol,
            "/root/Wan2.2": wan_repo
        }).uv_sync(uv_project_dir="./wan")
)

@app.cls(
    image=image,
    gpu="H100",
    timeout=15*60,
    volumes={
        "/root/Wan2.2-TI2V-5B": wan_vol,
        "/root/Wan2.2": wan_repo,
        "/root/outputs": video_outs
    }
)
class Model:
    @modal.enter()
    def load_weights(self):
        pass

    @modal.method()
    def generate(self):
        import subprocess

        prompt = "Two anthropomorphic cats in comfy boxing gear and bright gloves fight intensely on a spotlighted stage"

        print("Starting execution of subprocess")
        subprocess.run([
            "python",
            "/root/Wan2.2/generate.py",
            "--task", "ti2v-5B",
            "--size", "1280*704",
            "--ckpt_dir", "/root/Wan2.2-TI2V-5B",
            "--offload_model", "True",
            "--convert_model_dtype",
            "--t5_cpu",
            "--sample_steps", "50",
            "--save_file", "/root/outputs/video3.mp4",
            "--prompt", prompt
        ], check=True)
        print("Finished execution of subprocess")


@app.local_entrypoint()
def generate():
    Model().generate.remote()