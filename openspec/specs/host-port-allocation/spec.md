# host-port-allocation Specification

## Purpose
定义本仓库对宿主机发布的默认端口分配，覆盖应用、托管 MinIO 和产品手册预览，并保持容器内部通信端口独立。

## Requirements
### Requirement: 本仓库宿主机端口统一分配

本仓库提供的 Compose 配置 MUST 将默认宿主机发布端口设置在 39051～39099，并使 env 示例和部署文档与映射一致。

#### Scenario: 默认启动应用

- **WHEN** 使用根目录 Compose 或本地、生产 Compose 的默认端口启动应用
- **THEN** 应用在宿主机 39051 可访问

#### Scenario: 启动托管 MinIO

- **WHEN** 使用本地托管 MinIO Compose 的默认端口启动
- **THEN** MinIO API 在宿主机 39052 可访问，Console 在 39053 可访问

#### Scenario: 启动产品手册预览

- **WHEN** 启用 docs-site profile 且未覆盖端口变量
- **THEN** 产品手册在宿主机 39054 可访问

#### Scenario: 服务间通信

- **WHEN** 容器内应用与托管 MinIO 通信
- **THEN** 继续使用原有容器内部端口，不依赖宿主机发布端口

#### Scenario: macOS 打包启动

- **WHEN** 启动 macOS 打包应用及其捆绑 MinIO
- **THEN** 应用监听本机 39051，MinIO API 监听 39052，Console 监听 39053
