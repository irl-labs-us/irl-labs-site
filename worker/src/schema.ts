export const inquiryTypes = [
  { id: "project", label: "A project" },
  { id: "advice", label: "Data or team workflows" },
  { id: "investor", label: "Investor inquiry" },
  { id: "other", label: "Something else" },
] as const;

export type InquiryType = (typeof inquiryTypes)[number]["id"];

export const limits = {
  name: 100,
  email: 254,
  org: 150,
  message: 4000,
  token: 2048,
  type: 16,
  website: 0,
};
export type Inquiry = Record<keyof typeof limits, string>;
export function address(s: unknown): s is string {
  return (
    typeof s === "string" &&
    s.length <= 254 &&
    !/[\r\n]/.test(s) &&
    /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i.test(
      s,
    )
  );
}
export function valid(data: unknown): data is Inquiry {
  if (
    !data ||
    typeof data !== "object" ||
    Object.keys(data).length !== Object.keys(limits).length
  )
    return false;
  const d = data as Inquiry;
  return (
    (Object.keys(limits) as (keyof Inquiry)[]).every(
      (k) => typeof d[k] === "string" && d[k].length <= limits[k],
    ) &&
    !!d.name.trim() &&
    !!d.message.trim() &&
    !!d.token.trim() &&
    address(d.email) &&
    inquiryTypes.some((t) => t.id === d.type)
  );
}
