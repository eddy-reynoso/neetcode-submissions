class Solution:
    def threeSum(self, nums: List[int]) -> List[List[int]]:
        value_to_indexes = {}
        for i, v in enumerate(nums):
            if v not in value_to_indexes:
                value_to_indexes[v] = set()
            value_to_indexes[v].add(i)
        
        res = []
        id_set = set()
        for i in range(len(nums)-1):
            for j in range(i+1, len(nums)):
                i_value = nums[i]
                j_value = nums[j]
                target = (i_value+j_value)*-1
                if target in value_to_indexes:
                    index_set = value_to_indexes[target]
                    for index in index_set:
                        if index == i or index == j:
                            continue
                        values_to_add = sorted([nums[i], nums[j], nums[index]])
                        values_to_add_tuple = tuple(values_to_add)
                        if values_to_add_tuple in id_set:
                           break
                        res.append(values_to_add)
                        id_set.add(values_to_add_tuple)
                        break

        return res