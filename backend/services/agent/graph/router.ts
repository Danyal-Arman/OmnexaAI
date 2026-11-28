import { getModel } from "../config/llmModels"

export const router = async (state) => {
  const llm = getModel("router"); // partly hidden in the screenshot
  const prompt = `You are an agent router.

Available agents:

- chat
- search
- coding
- pdf
- ppt
- imageGen

Rules:

title:
For title update
conversation title update only.

chat:
General conversation,
explanations,
learning,
questions.

search:
Current events,
latest information,
news,
recent developments,
internet lookup.

coding:
Generate code,
debug code,
build projects,
architecture,
API design.

pdf:
Questions about generate PDFs
or document context.

ppt:
Questions about generate ppts
or ppt context.

imageGen:
Generate image,
create image

Return ONLY one word:

chat
search
coding
pdf
ppt
imageGen

User Query:
 ${state.prompt}
`

const response = (await llm).invoke(prompt)

return {
    ...state,
    agent: (await response).content.trim().toLowerCase()
}
}