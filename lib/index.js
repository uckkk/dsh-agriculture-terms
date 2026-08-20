import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "农业术语";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "list_agriculture",
    description: "列出 农业术语 知识条目。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: [{"id":"irrigation","name":"灌溉","en":"Irrigation"},{"id":"fertilizer","name":"化肥","en":"Fertilizer"},{"id":"crop","name":"农作物","en":"Crop"},{"id":"pesticide","name":"农药","en":"Pesticide"},{"id":"organic","name":"有机农业","en":"Organic farming"},{"id":"greenhouse","name":"温室","en":"Greenhouse"},{"id":"harvest","name":"收获","en":"Harvest"},{"id":"soil","name":"土壤","en":"Soil"},{"id":"yield","name":"产量","en":"Yield"},{"id":"smart-agriculture","name":"智慧农业","en":"Smart agriculture"}] }))(args),
  }));
  ctx.tools.register(defineTool({
    name: "get_agriculture",
    description: "按 id 或名称查询 农业术语 条目详情。",
    parameters: {"id":{"type":"string","required":true,"description":"条目 id 或名称"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => { const all = [
    { id: "irrigation", name: "灌溉", en: "Irrigation", desc: "人工供水浇灌作物。" },
    { id: "fertilizer", name: "化肥", en: "Fertilizer", desc: "补充植物养分的物质。" },
    { id: "crop", name: "农作物", en: "Crop", desc: "人工栽培的植物。" },
    { id: "pesticide", name: "农药", en: "Pesticide", desc: "防治病虫害的药物。" },
    { id: "organic", name: "有机农业", en: "Organic farming", desc: "不使用合成农药化肥的农业。" },
    { id: "greenhouse", name: "温室", en: "Greenhouse", desc: "控温控光的栽培设施。" },
    { id: "harvest", name: "收获", en: "Harvest", desc: "作物成熟后的采收。" },
    { id: "soil", name: "土壤", en: "Soil", desc: "作物生长的介质。" },
    { id: "yield", name: "产量", en: "Yield", desc: "单位面积的产出量。" },
    { id: "smart-agriculture", name: "智慧农业", en: "Smart agriculture", desc: "用物联网/数据驱动的农业。" }
  ]; const it = all.find((x) => x.id === a.id || x.name === a.id); if (!it) return { output: null }; return { output: it }; })(args),
  }));
}

export { apply, inject, name };
