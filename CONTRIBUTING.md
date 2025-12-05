# Contributing to SwiftRev

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Focus on constructive feedback
- Maintain professional communication

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone <your-fork-url>`
3. Create a branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Test your changes
6. Commit with clear messages
7. Push to your fork
8. Create a Pull Request

## Development Setup

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Start MongoDB
docker-compose up -d mongodb

# Run in development mode
npm run start:dev
```

## Coding Standards

### TypeScript
- Use TypeScript for all code
- Enable strict mode
- Define proper types (avoid `any`)
- Use interfaces for object shapes
- Use enums for constants

### NestJS Conventions
- Follow NestJS module structure
- Use dependency injection
- Implement proper DTOs
- Use decorators appropriately
- Follow controller/service/repository pattern

### Code Style
- Use Prettier for formatting
- Follow ESLint rules
- Use meaningful variable names
- Write self-documenting code
- Add comments for complex logic

### File Naming
- Use kebab-case for files: `user-service.ts`
- Use PascalCase for classes: `UserService`
- Use camelCase for functions: `getUserById`
- Use UPPER_CASE for constants: `MAX_RETRY_COUNT`

## Commit Messages

Follow conventional commits:

```
type(scope): subject

body

footer
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

Examples:
```
feat(auth): add 2FA support
fix(transactions): resolve wallet deduction bug
docs(readme): update installation instructions
```

## Testing

### Unit Tests
```bash
npm run test
```

### Test Coverage
```bash
npm run test:cov
```

### E2E Tests
```bash
npm run test:e2e
```

### Writing Tests
- Write tests for new features
- Maintain test coverage above 80%
- Use descriptive test names
- Follow AAA pattern (Arrange, Act, Assert)
- Mock external dependencies

Example:
```typescript
describe('UserService', () => {
  it('should create a new user', async () => {
    // Arrange
    const createUserDto = { name: 'Test', email: 'test@example.com' };
    
    // Act
    const result = await service.create(createUserDto);
    
    // Assert
    expect(result).toBeDefined();
    expect(result.email).toBe(createUserDto.email);
  });
});
```

## Pull Request Process

1. **Update Documentation**: Update README, API docs, etc.
2. **Add Tests**: Include unit/integration tests
3. **Run Tests**: Ensure all tests pass
4. **Check Linting**: Run `npm run lint`
5. **Update Changelog**: Add entry to CHANGELOG.md
6. **Create PR**: Write clear description
7. **Request Review**: Tag relevant reviewers
8. **Address Feedback**: Make requested changes
9. **Merge**: Squash and merge when approved

## Pull Request Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests added/updated
- [ ] E2E tests added/updated
- [ ] Manual testing completed

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No new warnings generated
- [ ] Tests pass locally
- [ ] Dependent changes merged

## Screenshots (if applicable)

## Related Issues
Closes #123
```

## API Changes

When adding/modifying APIs:
1. Update Swagger documentation
2. Update API_TESTING.md
3. Maintain backward compatibility
4. Version breaking changes
5. Update Postman collection

## Database Changes

When modifying schemas:
1. Create migration script
2. Update seed data
3. Document changes
4. Test with existing data
5. Provide rollback procedure

## Security

- Never commit secrets or credentials
- Use environment variables
- Follow OWASP guidelines
- Report security issues privately
- Add security tests

## Documentation

- Update README for new features
- Add JSDoc comments
- Update API documentation
- Include code examples
- Keep docs in sync with code

## Review Process

### For Reviewers
- Check code quality
- Verify tests
- Test functionality
- Review documentation
- Provide constructive feedback
- Approve or request changes

### For Contributors
- Respond to feedback promptly
- Make requested changes
- Re-request review
- Be patient and respectful

## Release Process

1. Update version in package.json
2. Update CHANGELOG.md
3. Create release branch
4. Run full test suite
5. Build production bundle
6. Tag release
7. Deploy to staging
8. Test in staging
9. Deploy to production
10. Monitor for issues

## Questions?

- Open an issue for bugs
- Use discussions for questions
- Join our community chat
- Email: dev@healthcare.com

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Recognition

Contributors will be recognized in:
- CONTRIBUTORS.md file
- Release notes
- Project documentation

Thank you for contributing! 🎉
