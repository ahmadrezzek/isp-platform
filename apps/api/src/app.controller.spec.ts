import { Test } from '@nestjs/testing';
import { HealthController } from './app.controller';

describe('HealthController', () => {
  it('returns a healthy API status', async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [HealthController],
    }).compile();

    const controller = moduleRef.get(HealthController);
    expect(controller.health()).toEqual(
      expect.objectContaining({
        status: 'ok',
        service: 'isp-platform-api',
      }),
    );
    await moduleRef.close();
  });
});
