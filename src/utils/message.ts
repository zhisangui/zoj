import { createVNode, render } from "vue";
import MessageComponent from "@/components/ui/AppMessage.vue";

let messageInstance: any = null;

const initInstance = () => {
  if (messageInstance) return messageInstance;

  const container = document.createElement("div");
  document.body.appendChild(container);

  const vnode = createVNode(MessageComponent);
  render(vnode, container);

  messageInstance = vnode.component?.exposed;
  return messageInstance;
};

export const message = {
  success(content: string, duration = 3000) {
    const instance = initInstance();
    instance?.add({ content, type: "success", duration });
  },
  error(content: string, duration = 3000) {
    const instance = initInstance();
    instance?.add({ content, type: "error", duration });
  },
  warning(content: string, duration = 3000) {
    const instance = initInstance();
    instance?.add({ content, type: "warning", duration });
  },
  info(content: string, duration = 3000) {
    const instance = initInstance();
    instance?.add({ content, type: "info", duration });
  },
};
