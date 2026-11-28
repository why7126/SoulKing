---
purpose: 统一 Docker Compose 容器分组提案
content: 将根目录 Compose 项目名固定为 soulking
created_at: 2026-10-08 18:00:00
updated_at: 2026-10-08 18:00:00
---

## 背景

根目录 Compose 未指定项目名，Docker Desktop 按目录名把应用容器分到 `projectsoulking`，与部署矩阵使用的 `soulking` 分组不一致。用户要求项目容器统一显示在 `soulking` 分组。

## 变更内容

- 根目录 Compose 默认项目名设为 `soulking`。
- 将旧分组下由本仓库管理的应用容器迁移到新分组，保持应用端口、数据挂载和外部 MinIO 连接不变。
- 部署文档补充项目名及迁移说明。

## 能力范围

### 新增能力

- `compose-project-identity`：定义本仓库 Compose 默认项目名和 Docker 容器分组。

### 修改能力

无。

## 影响

影响 Docker Compose 资源标签及 Docker Desktop 分组；迁移会短暂停止并重建应用容器。不改变 API、DB、UI、权限、端口或对象存储连接契约。

## 产品数据采集与链路观测

`product_data_collection_observability: not_applicable`；`affected_layers: []`。项目名仅影响 Compose 资源归属，不修改 API、DB、请求日志、行为事件、Task Trace、请求封装、媒体链路或对象存储观测。验证 Compose 项目名、容器标签和健康接口。
