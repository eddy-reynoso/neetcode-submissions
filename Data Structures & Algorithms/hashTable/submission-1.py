class HashTable:
    LOAD_FACTOR = 0.5

    def __init__(self, capacity: int):
        self.capacity = capacity
        self.size = 0
        self.buckets = [[] for _ in range(capacity)]

    def _index(self, key):
        return hash(key)%self.capacity

    def insert(self, key: int, value: int) -> None:
        index = self._index(key)
        key_found = False
        for i in self.buckets[index]:
            if i.key == key:
                i.value = value
                key_found = True
        
        if not key_found:
            self.buckets[index].append(HashNode(key, value))
            self.size+=1
        if self.size/self.capacity>=0.5:
            self.resize()

    def get(self, key: int) -> int:
        index = self._index(key)
        for i in self.buckets[index]:
            if i.key == key:
                return i.value

        return -1

    def remove(self, key: int) -> bool:
        if self.get(key) == -1:
            return False

        index = self._index(key)
        index_to_remove = -1
        for idx, i in enumerate(self.buckets[index]):
            if i.key == key:
                index_to_remove = idx
                
        self.buckets[index].pop(index_to_remove)         
        self.size-=1
        return True

    def getSize(self) -> int:
        return self.size

    def getCapacity(self) -> int:
        return self.capacity

    def resize(self) -> None:
        self.capacity *=2
        new_buckets = [[] for _ in range(self.capacity)]

        for i, b in enumerate(self.buckets):
            for v in self.buckets[i]:
                new_index = self._index(v.key)
                new_buckets[new_index].append(HashNode(v.key, v.value))

        self.buckets = new_buckets


class HashNode:
    def __init__(self, key, value):
        self.key=key
        self.value=value
