import { _decorator, Component, director, MeshRenderer, Node, RenderTexture, Sprite } from 'cc';

const { ccclass, property } = _decorator;

@ccclass('Barrier')
export class Barrier extends Component {
  @property(RenderTexture)
  depthTex?: RenderTexture | null = null;

  start(): void {
    if (!this.depthTex.isValid) return;

    let bind = 'depthTexture';
    let material = this.node.getComponent(MeshRenderer).getMaterialInstance(0);
    material.setProperty(bind, this.depthTex.window.framebuffer.depthStencilTexture);
    let pass0 = material.passes[0];
    let bindingIdx = pass0.getBinding(bind);
    pass0.bindSampler(bindingIdx, director.root.pipeline.globalDSManager.pointSampler);
  }
}


