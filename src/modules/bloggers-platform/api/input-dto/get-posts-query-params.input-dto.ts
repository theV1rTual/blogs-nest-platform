import {BaseQueryParams} from '../../../../core/dto/base.query-params.input-dto';
import {IsEnum} from 'class-validator';
import {UsersSortBy} from '../../../user-accounts/api/input-dto/users-sort-by';

export enum PostsSortBy {
    CreatedAt = 'createdAt',
    Title = 'title',
    ShortDescription = 'shortDescription',
    Content = 'content',
    BlogId = 'blogId',
    BlogName = 'blogName',
}

export class GetPostsQueryParams extends BaseQueryParams {
    @IsEnum(PostsSortBy)
    sortBy = PostsSortBy.CreatedAt;
}
