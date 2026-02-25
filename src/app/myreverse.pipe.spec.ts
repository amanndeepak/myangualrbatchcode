import { MyreversePipe } from './myreverse.pipe';

describe('MyreversePipe', () => {
  it('create an instance', () => {
    const pipe = new MyreversePipe();
    expect(pipe).toBeTruthy();
  });
});
