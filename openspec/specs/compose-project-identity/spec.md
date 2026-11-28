# compose-project-identity Specification

## Purpose
定义 ProjectSoulKing 的 Docker Compose 默认项目名，使根目录兼容入口与部署矩阵使用同一容器分组。

## Requirements
### Requirement: Docker Compose 默认项目名

本仓库根目录与部署矩阵的 Compose 配置 MUST 默认使用 `soulking` 作为项目名，使其管理的容器在 Docker 工具中归入同一项目分组。

#### Scenario: 根目录启动应用

- **WHEN** 未指定 `-p` 或 `COMPOSE_PROJECT_NAME`，从根目录启动应用
- **THEN** Compose 项目名为 `soulking`，应用容器具有 `com.docker.compose.project=soulking` 标签

#### Scenario: 部署矩阵启动应用

- **WHEN** 未指定项目名覆盖项，使用本地或生产部署矩阵 Compose
- **THEN** Compose 项目名同为 `soulking`
