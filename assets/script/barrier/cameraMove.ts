import {
    _decorator, Camera, CCFloat, Component, EventKeyboard, game, Input, input, KeyCode, math, Node,
    Vec3
} from 'cc';

const { ccclass, property } = _decorator;

@ccclass('cameraMove')
export class cameraMove extends Component {
  @property(Camera)
  private mainCam: Camera | null = null;

  @property(CCFloat)
  private speed = 0.1;

  private targetVec: Vec3 = new Vec3(0, 0, 0);

  private startVec: Vec3 = new Vec3(0, 0, 7);

  private currDeg = 0;

  private currAcc = 0;

  onLoad () {
    input.on(Input.EventType.KEY_PRESSING, this.onKeyPressed, this);
  }

  update(dt: number): void {
    this.node.lookAt(this.targetVec, Vec3.UP);
    this.currAcc = math.clamp(this.currAcc, this.speed * dt * 2 * -1, this.speed * dt * 2 );
    this.currDeg += this.currAcc;
    this.currDeg = this.currDeg % 360;

    const rad = math.toRadian(this.currDeg);
    this.mainCam.node.setWorldPosition(Math.cos(rad) * this.startVec.x + Math.sin(rad) * this.startVec.z, this.mainCam.node.position.y, -Math.sin(rad) * this.startVec.x + Math.cos(rad) * this.startVec.z);

    const delta = Math.abs(this.currAcc);
    if (delta > (this.speed / 30) * dt) {
      const sign = Math.sign(this.currAcc);
      this.currAcc = (delta - (this.speed / 30) * dt) * sign; 
    } else {
      this.currAcc = 0;
    }
  }

  private onKeyPressed (event: EventKeyboard) {
    switch(event.keyCode) {
      case KeyCode.KEY_A:
        this.currAcc -= this.speed / 10 * game.deltaTime;
        break;
      case KeyCode.KEY_D:
        this.currAcc += this.speed / 10 * game.deltaTime;
        break;
    }
  }

  onDestroy () {
      input.off(Input.EventType.KEY_PRESSING, this.onKeyPressed, this);
  }
}


