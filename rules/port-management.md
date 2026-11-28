---
purpose: 端口规范
content: 本地端口、服务归属和冲突处理规则
created_at: 2026-07-15 00:00:00
updated_at: 2026-10-08 00:00:00
---

# 端口规范

| 服务 | 默认端口 |
|---|---:|
| ProjectSoulKing app 宿主机端口 | 39051 |
| 本仓库托管 MinIO API 宿主机端口 | 39052 |
| 本仓库托管 MinIO Console 宿主机端口 | 39053 |
| 产品手册预览宿主机端口 | 39054 |

上述分配仅约束本仓库对宿主机发布的端口。容器内 app 8000、MinIO API 9000、Console 9001、文档预览 3000 保持原值；并列 `../ProjectMinio` 的宿主机端口由其仓库管理，当前连接示例仍为 9000/9001。

端口变更必须同步 `.env.example`、`docker-compose.yml`、`docs/02-deployment.md` 和 README。
