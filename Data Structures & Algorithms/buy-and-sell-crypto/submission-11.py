class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        '''
        Track max profit 0
        Track start and end indexes (initialized as 0)

        While loop that breaks when end >= len(prices)
        

        max_profit = 1
        current_profit = 0
        buy_price = 1
        sell_price = 1
        current_profit = 1 

         s s 
         e e e e e
        [2,1,2,1,0,1,2]
        '''
        max_profit = 0
        start = 0
        end = 0

        while end < len(prices):
            buy_price = prices[start]
            sell_price = prices[end]
            current_profit =   sell_price - buy_price
            if current_profit < 0:
                start+=1
            else:
                end +=1 
            max_profit = max(max_profit, current_profit)

        return max_profit