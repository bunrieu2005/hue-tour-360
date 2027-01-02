import Rewards from "@/features/reward/Rewards";
import VoucherTamKhoa from "@/features/reward/VoucherTamKhoa";
import { KHOA_VOUCHER } from "@/data/tinhNang";

export default function RewardsPage() {
  return KHOA_VOUCHER ? <VoucherTamKhoa /> : <Rewards />;
}
