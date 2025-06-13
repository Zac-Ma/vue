<template>
    <el-dialog :visible="isVisible" :title="dialogTitle" @close="handleClose" width="50%">
        <div class="content">
            <!-- 加载状态 -->
            <div v-if="loading" class="loading-container">
                <el-spinner></el-spinner> 数据加载中...
            </div>
            <div v-else>
                <!-- 头部信息 -->
                <div class="header">
                    <p class="total">共计：<span>{{ totalRecords }}</span> 条</p>

                    <!-- 分页信息 -->
                    <div class="pagination-container">
                        <span class="page-info">第 {{ params.pageNum }} / {{ totalPages }} 页</span>
                        <el-button @click="prevPage" :disabled="params.pageNum === 1">&lt;</el-button>
                        <el-button @click="nextPage" :disabled="params.pageNum >= totalPages">&gt;</el-button>
                    </div>
                </div>

                <!-- 主要内容 -->
                <el-table v-if="currentRecord" :data="[currentRecord]" border>
                    <el-table-column prop="subjectType" label="主体类型"></el-table-column>
                    <el-table-column prop="submitTime" label="提交时间"></el-table-column>
                </el-table>

                <el-table v-if="currentRecord" :data="[formattedRecord]" border class="mt-2">
                    <el-table-column prop="individualContact" label="主体名称"></el-table-column>
                    <el-table-column prop="contactField" :label="contactLabel"></el-table-column>
                </el-table>

                <el-table v-if="currentRecord" :data="[formattedRecord]" border class="mt-2">
                    <el-table-column prop="individualProfessionalField" :label="fieldLeaderLabel"></el-table-column>
                    <el-table-column prop="workPhone" :label="workPhoneLabel"></el-table-column>
                </el-table>


                <!-- 方案描述 -->
                <h3 class="section-title">方案描述</h3>
                <p class="description">{{ currentRecord ? currentRecord.solutionDescription : "暂无数据" }}</p>

                <!-- 方案附件 -->
                <h3 class="section-title">方案附件</h3>
                <div class="attachments">
                    <el-link v-for="(file, index) in (currentRecord ? currentRecord.solutionAttachment : [])"
                        :key="index" :href="file.url" type="primary">
                        {{ file.name }} | <span class="download">下载</span>
                    </el-link>
                </div>
            </div>
        </div>

        <span slot="footer" class="dialog-footer">
            <el-button type="primary" @click="handleClose">返回</el-button>
        </span>
    </el-dialog>
</template>

<script>
import { diffcultyList } from "@/api/myselfService/getlist";

export default {
    name: "TransportModal",
    props: {
        isVisible: Boolean,
        technicalDifficultyId: {
            type: Number,
            default: null
        }
    },
    data() {
        return {
            loading: false,
            records: [],
            totalItems: 0, // 存储总数据条数
            dialogTitle: "加载中...",
            params: {
                pageSize: 1,
                pageNum: 1,
                technicalDifficultyId: null
            }
        };
    },
    computed: {
        totalRecords() {
            return this.totalItems;
        },
        totalPages() {
            return Math.ceil(this.totalItems / this.params.pageSize);
        },
        currentRecord() {
            return this.records.length > 0 ? this.records[0] : null;
        },
       
        formattedRecord() {
            if (!this.currentRecord) return {};

            const isTeam = this.currentRecord.subjectType === "团队";
                return {
                    ...this.currentRecord,
                    contactField: isTeam ? this.currentRecord.teamSize : this.currentRecord.individualContact,
                    fieldLeader: isTeam ? this.currentRecord.leader : this.currentRecord.fieindividualProfessionalFieldld,
                    workPhone: isTeam ? this.currentRecord.individualHotline : this.currentRecord.individualWorkUnit
                };
            },
            contactLabel() {
                return this.currentRecord?.subjectType === "团队" ? "团队人数" : "联系电话";
            },
            fieldLeaderLabel() {
                return this.currentRecord?.subjectType === "团队" ? "负责人" : "专业领域";
            },
            workPhoneLabel() {
                return this.currentRecord?.subjectType === "团队" ? "联系电话" : "工作单位";
            }
    },
    watch: {
        isVisible(newValue) {
            if (newValue) {
                this.fetchData();
            }
        },
        technicalDifficultyId(newId) {
            if (newId) {
                this.params.technicalDifficultyId = newId;
                this.params.pageNum = 1; // 重新查询时重置页码
                this.fetchData();
            }
        }
    },
    methods: {
        async fetchData() {
            if (!this.technicalDifficultyId) return;
            this.loading = true;
            try {
                this.params.technicalDifficultyId = this.technicalDifficultyId;
                const response = await diffcultyList(this.params);
                if (response && response.rows) {
                    this.records = response.rows;
                    this.totalItems = response.total || 0;
                    this.dialogTitle = response.rows.length > 0 ? response.rows[0].technicalDifficultyName : "无数据";
                } else {
                    this.records = [];
                    this.totalItems = 0;
                    this.dialogTitle = "无数据";
                }
            } catch (error) {
                console.error("数据获取失败:", error);
                this.records = [];
                this.totalItems = 0;
                this.dialogTitle = "加载失败";
            } finally {
                this.loading = false;
            }
        },
        handleClose() {
            this.$emit("close");
        },
        prevPage() {
            if (this.params.pageNum > 1) {
                this.params.pageNum--;
                this.fetchData();
            }
        },
        nextPage() {
            if (this.params.pageNum < this.totalPages) {
                this.params.pageNum++;
                this.fetchData();
            }
        }
    }
};
</script>

<style scoped>
.content {
    padding: 10px;
}

.loading-container {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    color: #666;
}

.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
}

.total {
    color: #0056b3;
    font-size: 16px;
}

.pagination-container {
    display: flex;
    align-items: center;
}

.page-info {
    margin-right: 10px;
    font-size: 14px;
    color: #666;
}

.pagination-container .el-button {
    margin: 0 5px;
}

.section-title {
    font-size: 18px;
    font-weight: bold;
    margin-top: 20px;
}

.description {
    color: #333;
    font-size: 14px;
    line-height: 1.5;
}

.download {
    color: #007bff;
    cursor: pointer;
}

.dialog-footer {
    text-align: center;
}
</style>
