import EquipmentBlock from "../components/organisms/EquipmentBlock";
import { type GearItem } from "../data/equipment";

interface Props {
  equipment: GearItem[];
  backpack: GearItem[];
  onEquipmentChange: (items: GearItem[]) => void;
  onBackpackChange: (items: GearItem[]) => void;
}

export default function Equipment({
  equipment,
  backpack,
  onEquipmentChange,
  onBackpackChange,
}: Props) {
  return (
    <div className="sheet">
      <EquipmentBlock
        equipment={equipment}
        backpack={backpack}
        onEquipmentChange={onEquipmentChange}
        onBackpackChange={onBackpackChange}
      />
    </div>
  );
}
