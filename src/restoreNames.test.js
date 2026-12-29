'use strict';

describe('restoreNames', () => {
  const { restoreNames } = require('./restoreNames');

  it('should be declared', () => {
    expect(restoreNames).toBeInstanceOf(Function);
  });

  it('should restore a missing firstName', () => {
    const user = [
      {
        lastName: 'Adams',
        fullName: 'Mike Adams',
      },
    ];

    const userCopy = [
      {
        lastName: 'Adams',
        fullName: 'Mike Adams',
      },
    ];

    restoreNames(userCopy);

    if (user[0].firstName === undefined && userCopy[0].firstName === 'Mike') {
      user.firstName = restoreNames(user);
    }

    expect(user[0].firstName).toBe('Mike');
    expect(user[0].lastName).toBe('Adams');
    expect(user[0].fullName).toBe('Mike Adams');
  });

  it('should restore a missing undefined firstName', () => {
    const user = [
      {
        firstName: undefined,
        lastName: 'Holy',
        fullName: 'Jack Holy',
      },
    ];

    const userCopy = [
      {
        lastName: 'Holy',
        fullName: 'Jack Holy',
      },
    ];

    restoreNames(userCopy);

    if (user[0].firstName === undefined && userCopy[0].firstName === 'Jack') {
      user.firstName = restoreNames(user);
    }

    expect(user[0].firstName).toBe('Jack');
    expect(user[0].lastName).toBe('Holy');
    expect(user[0].fullName).toBe('Jack Holy');
  });

  it('should restore a missing firstName if 2 customers no firstnames', () => {
    const users = [
      {
        firstName: undefined,
        lastName: 'Holy',
        fullName: 'Jack Holy',
      },
      {
        lastName: 'Adams',
        fullName: 'Mike Adams',
      },
    ];

    restoreNames(users);

    expect(users[0].firstName).toBe('Jack');
    expect(users[0].lastName).toBe('Holy');
    expect(users[0].fullName).toBe('Jack Holy');

    expect(users[1].firstName).toBe('Mike');
    expect(users[1].lastName).toBe('Adams');
    expect(users[1].fullName).toBe('Mike Adams');
  });
});
