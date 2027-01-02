'use strict';

describe('restoreNames', () => {
  const { restoreNames } = require('./restoreNames');

  it('should be declared', () => {
    expect(restoreNames).toBeInstanceOf(Function);
  });

  it('should restore firstName when it is undefined', () => {
    const users = [
      { firstName: undefined, lastName: 'Holy', fullName: 'Jack Holy' },
    ];

    restoreNames(users);

    expect(users[0].firstName).toBe('Jack');
  });

  it('should restore firstName when the field is missing', () => {
    const users = [{ lastName: 'Adams', fullName: 'Mike Adams' }];

    restoreNames(users);

    expect(users[0].firstName).toBe('Mike');
  });

  it('should not change an existing firstName', () => {
    const users = [
      { firstName: 'Anna', lastName: 'Smith', fullName: 'Kate Smith' },
    ];

    restoreNames(users);

    expect(users[0].firstName).toBe('Anna');
  });

  it('should return nothing', () => {
    const users = [{ fullName: 'Jack Holy' }];

    expect(restoreNames(users)).toBeUndefined();
  });

  it('should handle several users at once', () => {
    const users = [
      { firstName: undefined, lastName: 'Holy', fullName: 'Jack Holy' },
      { lastName: 'Adams', fullName: 'Mike Adams' },
    ];

    restoreNames(users);

    expect(users[0].firstName).toBe('Jack');
    expect(users[1].firstName).toBe('Mike');
  });

  it('should handle an empty array', () => {
    const users = [];

    expect(() => restoreNames(users)).not.toThrow();
    expect(users).toEqual([]);
  });
});
