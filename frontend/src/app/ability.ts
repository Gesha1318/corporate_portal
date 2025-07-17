import { AbilityBuilder, createMongoAbility } from '@casl/ability';
import { User } from '../features/auth/types';

export function defineAbilityFor(user: User | null) {
  const { can, cannot, build } = new AbilityBuilder(createMongoAbility);

  // Анонимные пользователи
  can('read', 'Section', { isPrivate: false });

  if (user) {
    // Базовые права
    can('read', 'Section');
    can('read', 'Document');

    // Права по ролям
    user.permissions.forEach(permission => {
      can(permission.action, permission.subject);
    });

    // Админы
    if (user.isAdmin) {
      can('manage', 'all');
    }
  }

  return build();
}