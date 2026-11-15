// 여러 setTimeout을 묶어서 한 번에 취소하기 위한 작은 헬퍼

export class TimerGroup {
  #ids = new Set();

  after(ms, callback) {
    const id = setTimeout(() => {
      this.#ids.delete(id);
      callback();
    }, ms);
    this.#ids.add(id);
    return id;
  }

  clear() {
    this.#ids.forEach(clearTimeout);
    this.#ids.clear();
  }
}
