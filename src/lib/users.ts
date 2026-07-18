import db from "./db";

export interface DiscordUserData {
  discordId: string;
  username: string;
  email: string | null;
  avatar: string | null;
}

export async function syncDiscordUser(user: DiscordUserData) {
  const [rows] = await db.query(
    `
    SELECT id
    FROM users
    WHERE discord_id = ?
    LIMIT 1
    `,
    [user.discordId]
  );

  const users = rows as { id: number }[];

  if (users.length === 0) {
    await db.query(
      `
      INSERT INTO users
      (
        username,
        email,
        avatar,
        discord_id,
        is_active,
        created_at,
        updated_at,
        last_login_at
      )
      VALUES (?, ?, ?, ?, 1, NOW(), NOW(), NOW())
      `,
      [
        user.username,
        user.email,
        user.avatar,
        user.discordId,
      ]
    );

    console.log("✅ Ny Discord-bruger oprettet:", user.username);

    return;
  }

  await db.query(
    `
    UPDATE users
    SET
      username = ?,
      email = ?,
      avatar = ?,
      is_active = 1,
      updated_at = NOW(),
      last_login_at = NOW()
    WHERE discord_id = ?
    `,
    [
      user.username,
      user.email,
      user.avatar,
      user.discordId,
    ]
  );

  console.log("🔄 Discord-bruger opdateret:", user.username);
}

export async function getUserRole(discordId: string) {
  const [rows] = await db.query(
    `
    SELECT r.name
    FROM users u
    INNER JOIN user_roles ur ON ur.user_id = u.id
    INNER JOIN roles r ON r.id = ur.role_id
    WHERE u.discord_id = ?
    LIMIT 1
    `,
    [discordId]
  );

  const result = rows as { name: string }[];

  return result.length > 0 ? result[0].name : null;
}