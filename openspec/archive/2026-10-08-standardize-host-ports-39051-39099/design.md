---
purpose: 宿主机端口调整设计
content: 记录端口分配、边界、迁移和回滚方案
created_at: 2026-10-08 17:50:00
updated_at: 2026-10-08 17:50:00
---

## 背景

本仓库有根 Compose、托管 MinIO 的本地 Compose，以及外部 MinIO 的本地和生产 Compose。macOS 打包启动器也会直接在本机监听应用和捆绑 MinIO 端口。宿主机映射端口分散，容器内部服务端口用于服务间通信。

## 目标与边界

- 所有本仓库默认宿主机发布端口落在 39051～39099。
- 分配：应用 39051、托管 MinIO API 39052、Console 39053、文档预览 39054。
- 容器内部端口保持原值，避免改变服务间通信和镜像启动契约。
- 外部 ProjectMinio 仓库由其自身配置管理；本仓库连接它的示例地址暂按现有端口保留。

## 决策

Compose 的宿主机侧使用 `HOST_PORT_*` 变量，默认值与 env 示例一致。根 Compose 用 39051 映射容器 8000。`project.yaml` 同步宿主机默认值，保留 internal/container port。开发直跑文档使用 39051，启动命令需显式指定端口。

macOS 打包模式的捆绑 MinIO 使用本机 39052/39053，应用使用 39051；开发模式仍连接外部 ProjectMinio 的现有 9000 端口。

备选方案是同时调整容器内端口；这会扩散到 Dockerfile、健康检查与服务间 MinIO 地址，超出宿主机端口治理目标。

## 风险与迁移

- 已有真实 env 不会随示例更新；部署人员需迁移 `HOST_PORT_*` 与浏览器可见的 S3 endpoint。
- 外部 MinIO 若仍使用 9000/9001，其端口不属于本仓库的对外发布端口；若需统一，必须同步调整相邻仓库及连接配置。
- 回滚时恢复旧 Compose/env 端口并重启；数据文件无需迁移。

## 产品数据采集与链路观测

`product_data_collection_observability: not_applicable`；`affected_layers: []`。仅端口映射和地址文档变动，不触及 API、DB、请求日志、行为事件、Task Trace、请求封装、媒体链路或对象存储观测。以 Compose 展开配置和静态引用检查验证。
