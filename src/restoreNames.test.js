'use strict';

describe('restoreNames', () => {
  const { restoreNames } = require('./restoreNames');

  it('should be declared', () => {
    expect(restoreNames).toBeInstanceOf(Function);
  });

  it('should return undefined', () => {
    const users = [
      { firstName: 'John', lastName: 'Doe', fullName: 'John Doe' },
      { firstName: '', lastName: 'Smith', fullName: 'Jane Smith' },
    ];
    const result = restoreNames(users);

    expect(result).toBeUndefined();
  });

  it('should restore first names when it is missing or undefined', () => {
    const users = [
      { firstName: 'John', lastName: 'Doe', fullName: 'John Doe' },
      { lastName: 'Smith', fullName: 'Jane Smith' },
      { firstName: undefined, lastName: 'Johnson', fullName: 'Emily Johnson' },
    ];

    restoreNames(users);
    expect(users[1].firstName).toBe('Jane');
    expect(users[2].firstName).toBe('Emily');
  });

  it('should not modify first names when they are already present', () => {
    const users = [
      { firstName: 'John', lastName: 'Doe', fullName: 'John Doe' },
      { firstName: 'Jane', lastName: 'Smith', fullName: 'Jane Smith' },
    ];

    restoreNames(users);
    expect(users[0].firstName).toBe('John');
    expect(users[1].firstName).toBe('Jane');
  });
});
