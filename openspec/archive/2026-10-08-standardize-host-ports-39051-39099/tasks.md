---
purpose: 宿主机端口调整任务
content: 跟踪部署配置、文档和验证工作
created_at: 2026-10-08 17:50:00
updated_at: 2026-10-08 17:50:00
---

## 1. 部署配置

- [x] 1.1 更新根目录及 local/prod Compose 的默认宿主机映射端口
- [x] 1.2 更新各 env 示例、启动脚本和 project.yaml 的宿主机端口默认值
- [x] 1.3 更新 macOS 打包启动器的本机监听端口

## 2. 文档与引用

- [x] 2.1 更新 README、端口规范、部署文档及开发辅助脚本中的访问地址
- [x] 2.2 标明外部 ProjectMinio 与容器内部端口的边界和真实 env 迁移步骤

## 3. 验证

- [x] 3.1 校验 OpenSpec、目录结构、端口引用和 Compose 展开配置
