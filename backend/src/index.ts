import { create, toJsonString } from "@bufbuild/protobuf";
import { AmountSchema } from "@signet-crosschain-vault/api/signet_crosschain_vault/type/v1/amount_pb";
import { Chain } from "@signet-crosschain-vault/api/signet_crosschain_vault/type/v1/chain_pb";

const amount = create(AmountSchema, {
  token: { code: "ETH", issuer: "__CHAIN__", chain: Chain.ETHEREUM },
  value: { value: "1.5" },
});

console.log(toJsonString(AmountSchema, amount));
