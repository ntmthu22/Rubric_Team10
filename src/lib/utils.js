import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export const memberList = {
  name: "Group10_TheLinkedBy",
  members: [
    { name: "Nguyễn Trần Minh Thư", type: "Leader" },
    { name: "Đặng Thị Cẩm Thi", type: "Mentee" },
    { name: "Lưu Vũ Lâm", type: "Mentee" },
    { name: "Nguyễn Phước Huy Long", type: "Mentee" },
    { name: "Nguyễn Thành Khang Bảo", type: "Mentee" },
    { name: "Nguyễn Vương Thùy Ngân", type: "Mentor" },
    { name: "Ngô Triệu Ngọc Mai", type: "Mentor" },
  ],
}

export const memType = [
  {
    heading: "Loại",
    member: [
      { label: "Mentee", value: "Mentee" },
      { label: "Mentor", value: "Mentor" },
      { label: "Leader", value: "Leader" },
    ],
  },
]
