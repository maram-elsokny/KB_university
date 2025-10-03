import getQandA from "../repositories/index";
import { useQuery } from "@tanstack/react-query";
import type QandAItem from '../../types/index'


export const useQandAQuery = () => {
  return useQuery<QandAItem[]>({
    queryKey: ["QandA"],
    queryFn: async () => {
      const response = await getQandA();
      console.log('hghds',response.data)
      return response.data;
    },
  });
};
