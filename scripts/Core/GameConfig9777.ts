import { _decorator } from 'cc';
import { GameConfig } from '../../../../cc-common/cc30-slot-module/SlotModuleExport';
import { PAY_SYSTEM_TYPE_ENUM } from '../../../../cc-common/cc30-slot-module/SlotModuleExport';
const { ccclass } = _decorator;
@ccclass('GameConfig9777')
export class GameConfig9777 extends GameConfig {
    public GAME_ID = "9777";
	public JP_PREFIX_EVENT = "9777_";
    public PAY_SYSTEM = PAY_SYSTEM_TYPE_ENUM.ALLWAYS;
    public TOTAL_BET_CREDIT:number = 20;

    public readonly DEFAULT_TRIAL_JACKPOT: any = {
		VND: {
			"1_GRAND": 400000,
			"2_GRAND": 800000,
			"3_GRAND": 1200000,
			"4_GRAND": 2000000,
			"5_GRAND": 4000000,
			"6_GRAND": 8000000,
			"7_GRAND": 12000000,
			"8_GRAND": 20000000,
			"9_GRAND": 40000000,
			"a_GRAND": 200000000,
			"b_GRAND": 400000000,
		},
		USD: {
			"1_USD_GRAND": 200,
			"1_USD_MAJOR": 50,
			"1_USD_MINI": 5,
			"1_USD_MINOR": 10,
			"2_USD_GRAND": 400,
			"2_USD_MAJOR": 100,
			"2_USD_MINI": 10,
			"2_USD_MINOR": 20,
			"3_USD_GRAND": 800,
			"3_USD_MAJOR": 200,
			"3_USD_MINI": 20,
			"3_USD_MINOR": 40,
			"4_USD_GRAND": 1000,
			"4_USD_MAJOR": 250,
			"4_USD_MINI": 25,
			"4_USD_MINOR": 50,
			"5_USD_GRAND": 2000,
			"5_USD_MAJOR": 500,
			"5_USD_MINI": 50,
			"5_USD_MINOR": 100,
			"6_USD_GRAND": 3000,
			"6_USD_MAJOR": 750,
			"6_USD_MINI": 75,
			"6_USD_MINOR": 150,
			"7_USD_GRAND": 5000,
			"7_USD_MAJOR": 1250,
			"7_USD_MINI": 125,
			"7_USD_MINOR": 250,
			"8_USD_GRAND": 10000.05,
			"8_USD_MAJOR": 2500.1,
			"8_USD_MINI": 250,
			"8_USD_MINOR": 500,
			"9_USD_GRAND": 20000,
			"9_USD_MAJOR": 5000,
			"9_USD_MINI": 500,
			"9_USD_MINOR": 1000,
			"a_USD_GRAND": 30000,
			"a_USD_MAJOR": 7500,
			"a_USD_MINI": 750,
			"a_USD_MINOR": 1500,
			"b_USD_GRAND": 50000,
			"b_USD_MAJOR": 12500,
			"b_USD_MINI": 1250,
			"b_USD_MINOR": 2500,
			"c_USD_GRAND": 100000,
			"c_USD_MAJOR": 25000,
			"c_USD_MINI": 2500,
			"c_USD_MINOR": 5000
		},
		THB: {
			"1_THB_GRAND": 3000,
			"2_THB_GRAND": 5000,
			"3_THB_GRAND": 10000,
			"4_THB_GRAND": 20000,
			"5_THB_GRAND": 30000,
			"6_THB_GRAND": 50000,
			"7_THB_GRAND": 100000,
			"8_THB_GRAND": 200000,
			"9_THB_GRAND": 300000,
			"a_THB_GRAND": 500000,
			"b_THB_GRAND": 1000000,
		}
	};
    public readonly DEFAULT_TRIAL_BET_ID: string = '80';
}