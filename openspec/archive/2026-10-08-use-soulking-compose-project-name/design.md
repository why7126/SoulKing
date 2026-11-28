---
purpose: Docker Compose 项目名设计
content: 固定项目名并迁移现有应用容器的方案
created_at: 2026-10-08 18:00:00
updated_at: 2026-10-08 18:00:00
---

## 背景

部署矩阵 Compose 已设置 `name: soulking`，根目录兼容 Compose 依赖目录名推导项目名。

## 目标与边界

根目录 Compose 与部署矩阵默认使用 `soulking` 分组。保留现有 `music-mvp-app` 容器名、39051 宿主机端口、卷挂载和外部 MinIO 地址。

## 决策

在根目录 `docker-compose.yml` 顶层加入 `name: soulking`。现有容器带有旧项目标签且固定容器名会冲突，因此先按旧项目名停用本仓库应用容器，再按新项目名启动。只操作本仓库应用，不停止外部 MinIO 或其他项目容器。

## 风险与迁移

迁移期间应用短暂不可用。若新项目启动失败，可将 `name` 恢复后重新启动旧项目；数据位于宿主机挂载目录，无需迁移。环境变量 `COMPOSE_PROJECT_NAME` 或 CLI `-p` 可覆盖默认项目名，验证时使用未覆盖的 Compose 配置。
