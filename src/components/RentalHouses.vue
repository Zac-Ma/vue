<template>
  <div class="rental-houses">
    <!-- 筛选条件 -->
    <div class="filter-section">
      <div class="filter-item">
        <span class="label">房源类型</span>
        <el-select v-model="filters.houseType" placeholder="请选择房源类型" clearable>
          <el-option
            v-for="item in typeOptions"
            :key="item.dictValue"
            :label="item.dictLabel"
            :value="item.dictValue">
          </el-option>
        </el-select>
      </div>
      <div class="filter-item">
        <span class="label">面积范围</span>
        <el-input v-model="filters.beginArea" placeholder="最小" class="area-input">
          <template #append>-</template>
        </el-input>
        <el-input v-model="filters.endArea" placeholder="最大" class="area-input">
        </el-input>
      </div>
      <div class="filter-item">
        <el-button type="primary" @click="handleSearch">筛选</el-button>
        <el-button @click="handleReset">重置</el-button>
      </div>
    </div>

    <!-- 房源列表 -->
    <div class="house-list">
      <template v-if="houses && houses.length > 0">
        <div v-for="house in houses" :key="house.houseId" class="house-card">
          <div class="house-image">
            <div class="no-image">暂无图片</div>
          </div>
          <div class="house-content">
            <h3 class="title">{{ house.houseName }}</h3>
            <div class="info">
              <span class="area">{{ house.floorArea }}㎡</span>
              <span class="price">¥{{ house.monthlyRent }}/㎡/月</span>
            </div>
            <div class="location">{{ house.location }}</div>
            <div class="status-tag" :class="{ 'available': house.status === '可租' }">
              {{ house.status }}
            </div>
            <div class="date">更新时间：{{ house.updateTime }}</div>
          </div>
        </div>
      </template>
      <div v-else class="no-data">
        暂无房源数据
      </div>
    </div>
  </div>
</template>

<script>
import {
    getDictValue
} from "@/api/myselfService/parkNews";

export default {
  name: 'RentalHouses',
  props: {
    pageNum: {
      type: Number,
      default: 1
    },
    pageSize: {
      type: Number,
      default: 9
    },
    houses: {
      type: Array,
      default: () => []
    }
  },
  watch: {
    pageNum: {
      handler(newVal) {
        if (newVal !== this.currentPage) {
          this.fetchData()
        }
      }
    }
  },
  data() {
    return {
      filters: {
        houseType: '',
        beginArea: '',
        endArea: ''
      },
      typeOptions: [], // 房源类型选项
      currentPage: this.pageNum
    }
  },
  created() {
    this.getTypeOptions()
    this.currentPage = this.pageNum
    this.fetchData()
  },
  methods: {
    // 获取房源类型选项
    async getTypeOptions() {
      try {
        const res = await getDictValue()
        if (res.code === 200 && Array.isArray(res.data)) {
          this.typeOptions = res.data
        }
      } catch (error) {
        console.error('获取房源类型失败:', error)
      }
    },
    // 获取数据
    fetchData() {
      this.currentPage = this.pageNum
      this.$emit('fetchRentalHouses', {
        pageNum: this.currentPage,
        pageSize: this.pageSize,
        houseType: this.filters.houseType,
        beginArea: this.filters.beginArea,
        endArea: this.filters.endArea
      })
    },
    // 处理搜索
    handleSearch() {
      this.currentPage = 1
      this.$emit('update:pageNum', 1)
      this.fetchData()
    },
    // 处理重置
    handleReset() {
      this.filters = {
        houseType: '',
        beginArea: '',
        endArea: ''
      }
      this.currentPage = 1
      this.$emit('update:pageNum', 1)
      this.fetchData()
    }
  }
}
</script>

<style scoped>
.rental-houses {
  padding: 20px 0;
  background: #fff;
  border-radius: 8px;
  min-height: 500px;
}

.filter-section {
  margin-bottom: 30px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}

.filter-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.label {
  font-size: 14px;
  color: #606266;
  white-space: nowrap;
}

.area-input {
  width: 100px;
}

.house-list {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 30px;
}

.house-card {
  width: calc((100% - 40px) / 3);
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.3s;
  cursor: pointer;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

.house-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.house-image {
  width: 100%;
  height: 200px;
  background: #f5f7fa;
  position: relative;
  overflow: hidden;
}

.house-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.no-image {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #909399;
  font-size: 14px;
  background: #f5f7fa;
}

.house-content {
  padding: 15px;
  position: relative;
}

.title {
  margin: 0;
  font-size: 16px;
  color: #303133;
  font-weight: normal;
  margin-bottom: 10px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.area, .price {
  font-size: 14px;
  color: #606266;
}

.price {
  color: #f56c6c;
  font-weight: bold;
}

.location {
  font-size: 14px;
  color: #606266;
  margin-bottom: 10px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.status-tag {
  position: absolute;
  top: 15px;
  right: 15px;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  background-color: #f56c6c;
  color: white;
}

.status-tag.available {
  background-color: #67c23a;
}

.date {
  font-size: 12px;
  color: #909399;
}

.no-data {
  width: 100%;
  text-align: center;
  padding: 40px 0;
  color: #909399;
  font-size: 14px;
}

@media screen and (max-width: 1200px) {
  .house-card {
    width: calc((100% - 20px) / 2);
  }
}

@media screen and (max-width: 768px) {
  .house-card {
    width: 100%;
  }
}
</style> 