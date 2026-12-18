/** mondalrajesh10102004@gmail.com -> mondalrajesh...004@gmail.com (keeps the full address out of the page text). */
export function maskEmail(email: string) {
  const [local, domain] = email.split("@");
  return local && domain && local.length > 15 ? `${local.slice(0, 12)}...${local.slice(-3)}@${domain}` : email;
}

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const box = document.createElement("textarea");
    box.value = text;
    box.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(box);
    box.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      /* ignore */
    }
    box.remove();
    return ok;
  }
}
