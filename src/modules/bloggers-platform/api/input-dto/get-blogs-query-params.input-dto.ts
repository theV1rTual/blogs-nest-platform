import {BaseQueryParams} from '../../../../core/dto/base.query-params.input-dto';
import {IsEnum, IsOptional, IsString} from 'class-validator';
import {UsersSortBy} from '../../../user-accounts/api/input-dto/users-sort-by';

export enum BlogsSortBy {
    CreatedAt = 'createdAt',
    Name = 'name',
    Description = 'description',
    WebsiteUrl = 'websiteUrl',
    IsMembership = 'isMembership',
}

export class GetBlogsQueryParams extends BaseQueryParams {
    @IsEnum(BlogsSortBy)
    sortBy = BlogsSortBy.CreatedAt;
    
    @IsOptional()
    @IsString()
    searchNameTerm: string | null = null;
}
