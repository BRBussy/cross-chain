# Architecture

## Decisions

1. **The API is defined in protobuf.** The files in `api/proto` are the contract, managed with buf.
2. **The RPC framework is Connect RPC.** Services are served and called through the Connect libraries.
3. **There is one TypeScript API library, and it is transport-neutral.** `api/ts` holds the code generated from the protobuf files and depends on no transport. Whoever uses the library supplies the transport, so the same package serves a browser and a Node process.
4. **The first backend is TypeScript on Node.** It serves the API with `@connectrpc/connect-node`. Midnight's application libraries (contract calls, wallet, indexer client) are published for TypeScript only, and the `@sig-net/midnight` packages are TypeScript as well.
5. **Server-to-client streaming is available to the design.** A server-streaming method reaches a browser over both the Connect and the gRPC-Web protocol. Client streaming and bidirectional streaming are kept out of any method a browser must call.
6. **Generated code is never committed.** `yarn api:generate` writes it to `api/ts/src`, which is gitignored.

## Folder layout

```
api/
  proto/     protobuf sources, the buf module signet_crosschain_vault
  ts/        @signet-crosschain-vault/api: the TypeScript library generated from api/proto
backend/     @signet-crosschain-vault/backend: the Node server
buf.yaml     the buf module and its lint rules
buf.gen.yaml the code generation (protoc-gen-es into api/ts/src)
package.json the yarn workspace (api/ts and backend) and its scripts
```

## Commands

| Command | What it does |
|---|---|
| `yarn install` | installs the workspace's dependencies |
| `yarn api:generate` | generates the TypeScript library from `api/proto` |
| `yarn api:lint` | lints the protobuf files and checks their formatting |
| `yarn build` | generates, then builds `api/ts`, then builds `backend` |
