import { atom, selector } from "recoil";

export const flatLocationState = atom({
    key: "flatLocation",
    default: {}
});

console.log("recoil line 8", flatLocationState);

export const groupDataSelector = selector({
    key: 'groupDataSets',
    get: ({ get }) => {
        const datas = get(flatLocationState);
        console.log("inside recoil selector", datas);
        if (!datas || !datas.location) {
            return {}
        }
        const groupedDatas = (datas) => {
            datas.reduce((acc, flatData) => {
                const city = flatData.city;
                if (!acc[city]) {
                    acc[city] = []
                }
                acc[city].push(city);
                return acc;
            }, {})
        }
        return groupedDatas
    }
});

console.log('grouped data selector', groupDataSelector);
