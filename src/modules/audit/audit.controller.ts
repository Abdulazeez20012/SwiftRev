import { Controller, Get, Query, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { AuditService } from './audit.service';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '../../schemas/user.schema';

@ApiTags('Audit')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN, UserRole.FINANCE)
@Controller('audit')
export class AuditController {
  constructor(private readonly auditService: AuditService) {}

  @Get()
  @ApiOperation({ summary: 'Get all audit logs' })
  @ApiResponse({ status: 200, description: 'List of audit logs' })
  findAll(@Query() paginationDto: PaginationDto) {
    return this.auditService.findAll(paginationDto);
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Get audit logs by user' })
  @ApiResponse({ status: 200, description: 'User audit logs' })
  findByUser(@Param('userId') userId: string, @Query() paginationDto: PaginationDto) {
    return this.auditService.findByUser(userId, paginationDto);
  }

  @Get('resource/:resource/:resourceId')
  @ApiOperation({ summary: 'Get audit logs by resource' })
  @ApiResponse({ status: 200, description: 'Resource audit logs' })
  findByResource(
    @Param('resource') resource: string,
    @Param('resourceId') resourceId: string,
    @Query() paginationDto: PaginationDto,
  ) {
    return this.auditService.findByResource(resource, resourceId, paginationDto);
  }
}
