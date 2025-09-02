from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

# 允许跨域
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # 只允许前端的地址
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SceneRequest(BaseModel):
    prompt: str

@app.post("/api/generate_scene")
def generate_scene(req: SceneRequest):
    # mock: 返回简单 3D 场景数据（cube + sphere）
       return {
        "objects": [
            # 立方体：使用十六进制颜色字符串（#ff0000 = 红色）
            {
                "type": "cube",
                "position": [0, 0, 0],  # 位于原点（相机在z=5，可见）
                "color":"#ff0000",
                "size": [1, 1, 1]  # 新增尺寸信息（可选，前端可动态调整）
            },
            # 球体：使用十六进制数值（0x0000ff = 蓝色）
            {
                "type": "sphere",
                "position": [2, 0, 0],  # 位于x=2处（在相机右侧，可见）
                "color": "#0000ff",
                "radius": 0.5  # 球体半径（可选）
            }
        ]
    }
