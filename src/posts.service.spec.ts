/// <reference types="jest" />

import { PostsService } from './posts.service';

describe('PostsService', () => {
  let postsService: PostsService;

  beforeEach(() => {
    postsService = new PostsService();
  });

  describe('.findMany', () => {
    const posts = [
      { id: '1', text: 'Post 1' },
      { id: '2', text: 'Post 2' },
      { id: '3', text: 'Post 3' },
      { id: '4', text: 'Post 4' },
    ];

    beforeEach(() => {
      posts.forEach(({ text }) => postsService.create({ text }));
    });

    it('should return all posts if called without options', () => {
      expect(postsService.findMany()).toEqual(posts);
    });

    it('should return correct posts for skip and limit options', () => {
      expect(postsService.findMany({ skip: 1, limit: 2 }))
        .toEqual([posts[1], posts[2]]);
    });

    it('should return correct posts for skip option only', () => {
      expect(postsService.findMany({ skip: 2 }))
        .toEqual([posts[2], posts[3]]);
    });

    it('should return correct posts for limit option only', () => {
      expect(postsService.findMany({ limit: 2 }))
        .toEqual([posts[0], posts[1]]);
    });

    it('should return all posts when skip is zero', () => {
      expect(postsService.findMany({ skip: 0 })).toEqual(posts);
    });

    it('should return an empty array when limit is zero', () => {
      expect(postsService.findMany({ limit: 0 })).toEqual([]);
    });

    it('should return an empty array when skip exceeds posts count', () => {
      expect(postsService.findMany({ skip: 5 })).toEqual([]);
    });

    it('should return all posts when limit exceeds posts count', () => {
      expect(postsService.findMany({ limit: 10 })).toEqual(posts);
    });
  });
});
