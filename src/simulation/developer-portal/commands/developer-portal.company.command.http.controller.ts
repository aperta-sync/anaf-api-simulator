import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { RegisterCompaniesCommand } from '../../application/developer-portal/developer-portal.commands';
import { RegisterCompaniesRequestDto } from './register-companies.request.dto';

/**
 * Handles internal company registration for test scenarios.
 */
@ApiTags('Developer Portal')
@Controller('developer-portal/api/internal/companies')
export class DeveloperPortalCompanyCommandHttpController {
  /**
   * Creates an instance of DeveloperPortalCompanyCommandHttpController.
   * @param commandBus Value for commandBus.
   */
  constructor(private readonly commandBus: CommandBus) {}

  /**
   * Registers companies, updating any already registered.
   */
  @Post()
  @HttpCode(200)
  @ApiOperation({
    summary: 'Register companies with the VAT lookup',
    description:
      'Registers each company so the VAT lookup answers its CUI with this name, address and VAT status. ' +
      'Registering a CUI again updates it. Once any company is registered, generated received invoices name only registered companies as suppliers, and uploaded invoices name a registered company as the customer.',
  })
  @ApiResponse({ status: 200, description: 'The registered company profiles' })
  @ApiResponse({
    status: 400,
    description: 'Bad Request — a CUI fails the checksum; nothing is registered',
  })
  async registerCompanies(@Body() dto: RegisterCompaniesRequestDto) {
    const companies = await this.commandBus.execute(
      new RegisterCompaniesCommand(dto.companies),
    );

    return { companies };
  }
}
