# 使用 pnpm 管理依赖

本项目使用 pnpm 管理依赖，构建目标为微信小程序。

## 常用命令

- 安装依赖：
    ```bash
    pnpm install
    ```
- 启动开发：

    ```bash
    pnpm dev
    ```

  在微信开发者工具中导入 `dist/dev/mp-weixin`。也可使用 `pnpm dev:mp-weixin`。

- 构建生产包：

    ```bash
    pnpm build
    ```

  产物位于 `dist/build/mp-weixin`。也可使用 `pnpm build:mp-weixin`。

- 添加依赖：
    ```bash
    pnpm add <包名>
    ```
- 删除依赖：
    ```bash
    pnpm remove <包名>
    ```

## 说明

- 已自动生成 `pnpm-lock.yaml`，请勿手动修改。
- 如遇 node_modules 兼容问题，可先删除 node_modules 和 pnpm-lock.yaml 后重新 `pnpm install`。
- 推荐全员统一使用 pnpm，避免包管理混乱。
