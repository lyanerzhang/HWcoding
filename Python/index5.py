from typing import List

# 输入: strs = ["eat", "tea", "tan", "ate", "nat", "bat"]

# 输出: [["bat"],["nat","tan"],["ate","eat","tea"]]
# [aet aet ant aet ant abt]

def groupAnagrams(strs: List[str]) -> List[List[str]]:
    anagram_dict = {}
    for s in strs:
        # 将字符串排序后作为键
        sorted_s = ''.join(sorted(s))
        if sorted_s not in anagram_dict:
            anagram_dict[sorted_s] = []
        anagram_dict[sorted_s].append(s)
    # 将字典的值转换为列表并返回
    return list(anagram_dict.values())
print(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))