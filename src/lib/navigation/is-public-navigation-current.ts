export function isPublicNavigationCurrent(pathname: string, href: string): boolean {
  const [targetPath, fragment] = href.split("#");

  if (!targetPath || fragment) {
    return false;
  }

  if (targetPath === "/") {
    return pathname === "/";
  }

  return pathname === targetPath || pathname.startsWith(`${targetPath}/`);
}
