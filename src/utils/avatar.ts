type UnknownRecord = Record<string, unknown>;

function asRecord(value: unknown): UnknownRecord | null {
  return value && typeof value === "object" ? (value as UnknownRecord) : null;
}

function toImageUrl(value: unknown): string | null {
  if (typeof value === "string" && value.trim()) {
    let url = value.trim();

    if (url.startsWith("http://")) {
      url = `https://${url.slice("http://".length)}`;
    }

    if (url.startsWith("/") && !url.startsWith("//")) {
      const backend = process.env.NEXT_PUBLIC_BACKEND_API;
      if (backend) {
        try {
          return `${new URL(backend).origin}${url}`;
        } catch {
          return url;
        }
      }
    }

    return url;
  }

  const record = asRecord(value);
  if (!record) return null;

  return (
    toImageUrl(record.url) ??
    toImageUrl(record.secureUrl) ??
    toImageUrl(record.secure_url) ??
    toImageUrl(record.src) ??
    toImageUrl(record.href)
  );
}

export function resolveUserImageUrl(value: unknown): string | null {
  const source = asRecord(value);
  if (!source) return null;

  const profile = asRecord(source.profile);
  const user = asRecord(source.user);

  const candidates = [
    source.profileImageUrl,
    source.profileImageURL,
    source.profile_image_url,
    source.profile_image,
    source.profileImage,
    source.profilePictureUrl,
    source.profilePictureURL,
    source.profile_picture_url,
    source.profilePicture,
    source.profile_picture,
    source.avatarUrl,
    source.avatarURL,
    source.avatar_url,
    source.avatar,
    source.imageUrl,
    source.imageURL,
    source.image_url,
    source.image,
    source.photoUrl,
    source.photo_url,
    source.photo,
    profile?.profileImageUrl,
    profile?.profile_image_url,
    profile?.profileImage,
    profile?.avatarUrl,
    profile?.avatar_url,
    profile?.avatar,
    profile?.imageUrl,
    profile?.image_url,
    profile?.image,
    user?.profileImageUrl,
    user?.profileImageURL,
    user?.profile_image_url,
    user?.profileImage,
    user?.avatarUrl,
    user?.avatar_url,
    user?.avatar,
    user?.imageUrl,
    user?.image_url,
    user?.image,
  ];

  for (const candidate of candidates) {
    const url = toImageUrl(candidate);
    if (url) return url;
  }

  return null;
}
