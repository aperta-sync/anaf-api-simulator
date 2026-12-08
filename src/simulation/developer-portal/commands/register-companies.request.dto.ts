import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  ValidateNested,
} from 'class-validator';

/**
 * One company to register with the VAT lookup.
 *
 * @remarks Used by: this module.
 */
export class RegisterCompanyDto {
  /**
   * The cui value, bare or RO-prefixed.
   */
  @IsString()
  @Matches(/^(RO)?\d{2,10}$/i, {
    message: 'cui must be numeric or RO-prefixed numeric',
  })
  cui!: string;

  /**
   * The name value.
   */
  @IsString()
  @IsNotEmpty()
  name!: string;

  /**
   * The address value, returned as `adresa` by the VAT lookup.
   */
  @IsString()
  @IsNotEmpty()
  address!: string;

  /**
   * The city value.
   */
  @IsString()
  @IsNotEmpty()
  city!: string;

  /**
   * The county value, when known.
   */
  @IsOptional()
  @IsString()
  county?: string;

  /**
   * The vatPayer value. Defaults to true.
   */
  @IsOptional()
  @IsBoolean()
  vatPayer?: boolean;
}

/**
 * Data transfer object for RegisterCompaniesRequestDto.
 *
 * @remarks Used by: src/simulation/developer-portal/commands/developer-portal.company.command.http.controller.ts.
 */
export class RegisterCompaniesRequestDto {
  /**
   * The companies value.
   */
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => RegisterCompanyDto)
  companies!: RegisterCompanyDto[];
}
