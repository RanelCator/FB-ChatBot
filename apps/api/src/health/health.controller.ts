import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

class HealthResponseDto {
  message: string;
}

@ApiTags('Health')
@Controller({
  path: 'health',
  version: '1',
})
export class HealthController {
    @Get()
    @ApiOperation({ summary: 'Health check endpoint' })
    @ApiOkResponse({
        description: 'API is running successfully',
        type: HealthResponseDto,
    })
    getHealth(): HealthResponseDto {
        return {
        message: 'API is running',
        };
    }
}
