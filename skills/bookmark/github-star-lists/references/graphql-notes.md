# GitHub Star Lists — GraphQL 备忘

## 两种模式与脚本

- **轻量整理**：`snapshot.mjs` → 手写 `moves.json`（只挪已有清单里的错配；多清单仓库也靠 move 归一）→ `light-plan.mjs` 生成校验 `plan.json` → `apply.mjs`（清单名不变所以不建不删、不取关）→ `verify.mjs`（有未归类 star 时加 `--allow-inbox`）。
- **深度整理**：`snapshot.mjs` → 手写全量 `plan.json` → `plan-check.mjs` → `apply.mjs` → `verify.mjs`。
- 两模式共用同一份 `plan.json` schema 和 `apply.mjs` 的 6 阶段门禁；`light-plan.mjs` 遇到过期成员（清单里有未 star 仓库）或未处理的多清单会直接 `INVALID`，此时走深度整理。

## 认证 & scope

- 脚本用 `gh auth token` 取 token，直接 `POST https://api.github.com/graphql`（`Authorization: bearer <token>`）。
- 读星标/清单：`repo`（或公开读）即可。
- **写清单**：`createUserList` / `updateUserList` / `deleteUserList` / `updateUserListsForItem` 需要 **`user`** scope。
- 取关：`removeStar` 需要 `repo`。
- 查看当前 token 的 scope：`gh api -i user` 看响应头 `x-oauth-scopes`；或 `gh auth status`。
- 授权（交互式，必须用户本人做）：`gh auth refresh -h github.com -s user`（增量授权，原有 scope 保留）。

## 用到的字段/类型

```graphql
# 星标（分页）
query($a:String){
  viewer {
    starredRepositories(first:100, after:$a, orderBy:{field:STARRED_AT, direction:DESC}) {
      totalCount
      pageInfo { hasNextPage endCursor }
      nodes {
        nameWithOwner description stargazerCount pushedAt
        primaryLanguage { name }
        repositoryTopics(first:12){ nodes { topic { name } } }
      }
    }
  }
}
```

```graphql
# 清单列表
query{ viewer{ lists(first:50){ nodes{ id name slug description items(first:1){ totalCount } } } } }

# 清单内仓库（items 是 union，必须内联片段；分页）
query($id:ID!, $a:String){
  node(id:$id){ ... on UserList {
    items(first:100, after:$a){ pageInfo{hasNextPage endCursor} nodes{ ... on Repository { nameWithOwner } } }
  } }
}
```

## 写操作（这次用到的）

```graphql
mutation($name:String!, $description:String) {
  createUserList(input:{name:$name, description:$description}) { list { id name slug } }
}

mutation($id:ID!) { deleteUserList(input:{listId:$id}) { clientMutationId } }

# 整体替换某仓库的归属清单集合：传 [唯一清单 id] = 严格唯一
mutation($itemId:ID!, $listId:ID!) {
  updateUserListsForItem(input:{itemId:$itemId, listIds:[$listId]}) { __typename }
}

mutation($id:ID!) { removeStar(input:{starrableId:$id}) { __typename } }
mutation($id:ID!) { addStar(input:{starrableId:$id}) { __typename } }   # 回滚用
```

- `itemId` / `starrableId` 都是 **repository node id**（不是 `owner/name`）：`repository(owner:$o, name:$n){ id }` 取。
- 多个 mutation 可用 alias 合并在一个请求里（脚本每次 20 个）；任一出错整请求 `errors`。
- 入参类型（内省结果）：`CreateUserListInput { name: String!, description: String, isPrivate: Boolean }`、`UpdateUserListsForItemInput { itemId: ID!, listIds: [ID!]! }`、`DeleteUserListInput { listId: ID! }`、`RemoveStarInput { starrableId: ID! }`。

## 语义陷阱（实测）

| 现象 | 结论 |
| --- | --- |
| 取消 star 后仓库仍在某清单里 | GitHub 不会自动清理清单成员；所以「未 star」≠「不在清单」 |
| 先 `removeStar` 再查清单 | 成员关系还在；要先从 plan 的 `repos` 排除 unstar 仓库，避免给它分配新清单 |
| `updateUserListsForItem` 传 `listIds:[a]` | 该仓库**只**留在 `a`，其它清单关系被清掉 → 严格唯一的实现 |
| 星标总数 = 所有清单成员数之和 | 在这份数据里只有「每个星标恰好 1 个清单、且无未 star 成员」才成立（verify.mjs 的核对原理） |
| `viewer.lists(first:50)` | 用于 50 个以内清单足够；更多要分页 |
| 清单不能嵌套、不能设排序 | 排序由 GitHub 侧栏自己决定，emoji 前缀只影响可扫视性 |
| 单个 query 内省 `__type` 最多 2 次 | 多类型一起内省会 `INTROSPECTION_LIMIT_EXCEEDED` |
| `gh api graphql -f query='...'` 在 PowerShell | 引号被吃、emoji 乱码、中文描述变 `?`；用 node + fetch 或 `-F query=@file`（文件无 BOM） |
| `ConvertFrom-Json` 读 600KB 备份 | PowerShell 5.1 直接崩；用 node |
| Node 24 + Windows 上 `fetch` 后 `process.exit(code)` | 触发 `Assertion failed: !(handle->flags & UV_HANDLE_CLOSING)`，退出码变成 `-1073740791`；改用 `process.exitCode` 自然退出（脚本已处理） |
