<template>
  <body class="bg-white">
    <!-- 顶部导航栏 -->
    <nav class="bg-white shadow-sm border-b border-gray-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-16">
                <div class="flex items-center space-x-8">
                    <div class="flex items-center">
                        <div class="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                            <span class="text-white font-bold text-lg">华</span>
                        </div>
                        <span class="ml-2 text-xl font-['Pacifico'] text-gray-800">logo</span>
                    </div>
                    <div class="hidden md:flex space-x-6">
                        <a href="#" class="text-primary font-medium">首页</a>
                        <a href="#" class="text-gray-600 hover:text-primary transition-colors">分类</a>
                        <a href="#" class="text-gray-600 hover:text-primary transition-colors">发布</a>
                        <a href="#" class="text-gray-600 hover:text-primary transition-colors">我的</a>
                    </div>
                </div>
                
                <div class="flex items-center space-x-4">
                    <div class="relative">
                        <input type="text" placeholder="搜索商品..." class="w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm">
                        <i class="fas fa-search absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 flex items-center justify-center"></i>
                    </div>
                    <button class="bg-primary text-white px-4 py-2 rounded-lg !rounded-button whitespace-nowrap hover:bg-opacity-90 transition-colors">
                        <i class="fas fa-plus mr-2"></i>发布
                    </button>
                    <div class="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                        <i class="fas fa-user text-gray-600 w-4 h-4 flex items-center justify-center"></i>
                    </div>
                </div>
            </div>
        </div>
    </nav>

    <!-- 轮播图区域 -->
    <section class="relative h-80 bg-gradient-to-r from-primary to-orange-400">
        <div class="absolute inset-0 bg-cover bg-center" style="background-image: url('https://ai-public.mastergo.com/ai/img_res/f148c4054163170f20b43d6c55ae76b7.jpg');"></div>
        <div class="absolute inset-0 bg-black bg-opacity-20"></div>
        <div class="relative max-w-7xl mx-auto px-4 h-full flex items-center">
            <div class="text-white">
                <h1 class="text-4xl font-bold mb-4">华侨大学二手交易平台</h1>
                <p class="text-xl opacity-90">安全便捷的校园二手交易，让闲置物品焕发新生</p>
            </div>
        </div>
    </section>

    <!-- 快速分类入口 -->
    <section class="py-12 bg-gray-50">
        <div class="max-w-7xl mx-auto px-4">
            <h2 class="text-2xl font-bold text-gray-800 mb-8 text-center">快速分类</h2>
            <div class="grid grid-cols-4 md:grid-cols-8 gap-6">
                <div class="text-center group">
                    <div class="w-16 h-16 mx-auto mb-3 bg-white rounded-xl shadow-sm p-2 group-hover:shadow-md transition-shadow">
                        <img src="https://ai-public.mastergo.com/ai/img_res/b37d9355bc2758508b26b31c096012a9.jpg" alt="手机数码" class="w-full h-full object-contain">
                    </div>
                    <span class="text-sm text-gray-600">手机数码</span>
                </div>
                <div class="text-center group">
                    <div class="w-16 h-16 mx-auto mb-3 bg-white rounded-xl shadow-sm p-2 group-hover:shadow-md transition-shadow">
                        <img src="https://ai-public.mastergo.com/ai/img_res/2dd1b0c3efcd5e9ccd467cee31d666dc.jpg" alt="书籍教材" class="w-full h-full object-contain">
                    </div>
                    <span class="text-sm text-gray-600">书籍教材</span>
                </div>
                <div class="text-center group">
                    <div class="w-16 h-16 mx-auto mb-3 bg-white rounded-xl shadow-sm p-2 group-hover:shadow-md transition-shadow">
                        <img src="https://ai-public.mastergo.com/ai/img_res/fe0ef8d807aac19d2aae02997ad8e7f4.jpg" alt="服装鞋包" class="w-full h-full object-contain">
                    </div>
                    <span class="text-sm text-gray-600">服装鞋包</span>
                </div>
                <div class="text-center group">
                    <div class="w-16 h-16 mx-auto mb-3 bg-white rounded-xl shadow-sm p-2 group-hover:shadow-md transition-shadow">
                        <img src="https://ai-public.mastergo.com/ai/img_res/9fb9f4ed0e5615644ded04267687fcb9.jpg" alt="家具用品" class="w-full h-full object-contain">
                    </div>
                    <span class="text-sm text-gray-600">家具用品</span>
                </div>
                <div class="text-center group">
                    <div class="w-16 h-16 mx-auto mb-3 bg-white rounded-xl shadow-sm p-2 group-hover:shadow-md transition-shadow">
                        <img src="https://ai-public.mastergo.com/ai/img_res/0880426cb6348e84e7730710896a1a8c.jpg" alt="运动户外" class="w-full h-full object-contain">
                    </div>
                    <span class="text-sm text-gray-600">运动户外</span>
                </div>
                <div class="text-center group">
                    <div class="w-16 h-16 mx-auto mb-3 bg-white rounded-xl shadow-sm p-2 group-hover:shadow-md transition-shadow">
                        <img src="https://ai-public.mastergo.com/ai/img_res/121d3e754b4b5f8b1ed1882206718eb4.jpg" alt="美妆护肤" class="w-full h-full object-contain">
                    </div>
                    <span class="text-sm text-gray-600">美妆护肤</span>
                </div>
                <div class="text-center group">
                    <div class="w-16 h-16 mx-auto mb-3 bg-white rounded-xl shadow-sm p-2 group-hover:shadow-md transition-shadow">
                        <img src="https://ai-public.mastergo.com/ai/img_res/872262a22a9e145173b3e23352d5e687.jpg" alt="乐器" class="w-full h-full object-contain">
                    </div>
                    <span class="text-sm text-gray-600">乐器</span>
                </div>
                <div class="text-center group">
                    <div class="w-16 h-16 mx-auto mb-3 bg-white rounded-xl shadow-sm p-2 group-hover:shadow-md transition-shadow">
                        <img src="https://ai-public.mastergo.com/ai/img_res/5cbf95f05bc1f3957c0bc9af05f8a632.jpg" alt="其他" class="w-full h-full object-contain">
                    </div>
                    <span class="text-sm text-gray-600">其他</span>
                </div>
            </div>
        </div>
    </section>

    <!-- 商品瀑布流 -->
    <section class="py-12">
        <div class="max-w-7xl mx-auto px-4">
            <div class="flex justify-between items-center mb-8">
                <h2 class="text-2xl font-bold text-gray-800">最新发布</h2>
                <div class="flex space-x-2">
                    <button class="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-colors">最新</button>
                    <button class="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-colors">价格</button>
                    <button class="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-colors">销量</button>
                </div>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <!-- 商品卡片 1 -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-100 product-card">
                    <div class="aspect-square bg-gray-100 rounded-t-xl overflow-hidden">
                        <img src="https://ai-public.mastergo.com/ai/img_res/37a844c2abe9608de27fe984d67ddf1a.jpg" alt="iPhone 13" class="w-full h-full object-cover">
                    </div>
                    <div class="p-4">
                        <h3 class="font-semibold text-gray-800 mb-2">iPhone 13 128G</h3>
                        <p class="text-primary font-bold text-lg mb-2">¥ 2800</p>
                        <div class="flex items-center text-sm text-gray-500">
                            <i class="fas fa-location-dot mr-1"></i>
                            <span>计算机学院</span>
                        </div>
                    </div>
                </div>

                <!-- 商品卡片 2 -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-100 product-card">
                    <div class="aspect-square bg-gray-100 rounded-t-xl overflow-hidden">
                        <img src="https://ai-public.mastergo.com/ai/img_res/505eed38313a4b3a929d1131b30a4219.jpg" alt="MacBook Pro" class="w-full h-full object-cover">
                    </div>
                    <div class="p-4">
                        <h3 class="font-semibold text-gray-800 mb-2">MacBook Pro 2021</h3>
                        <p class="text-primary font-bold text-lg mb-2">¥ 8500</p>
                        <div class="flex items-center text-sm text-gray-500">
                            <i class="fas fa-location-dot mr-1"></i>
                            <span>信息学院</span>
                        </div>
                    </div>
                </div>

                <!-- 商品卡片 3 -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-100 product-card">
                    <div class="aspect-square bg-gray-100 rounded-t-xl overflow-hidden">
                        <img src="https://ai-public.mastergo.com/ai/img_res/0a6d49b0e2061cb0b2745b8fc5a19260.jpg" alt="皮夹克" class="w-full h-full object-cover">
                    </div>
                    <div class="p-4">
                        <h3 class="font-semibold text-gray-800 mb-2">黑色皮夹克</h3>
                        <p class="text-primary font-bold text-lg mb-2">¥ 350</p>
                        <div class="flex items-center text-sm text-gray-500">
                            <i class="fas fa-location-dot mr-1"></i>
                            <span>服装学院</span>
                        </div>
                    </div>
                </div>

                <!-- 商品卡片 4 -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-100 product-card">
                    <div class="aspect-square bg-gray-100 rounded-t-xl overflow-hidden">
                        <img src="https://ai-public.mastergo.com/ai/img_res/c00451e0662c87355ea54a04cc9ac11d.jpg" alt="咖啡桌" class="w-full h-full object-cover">
                    </div>
                    <div class="p-4">
                        <h3 class="font-semibold text-gray-800 mb-2">实木咖啡桌</h3>
                        <p class="text-primary font-bold text-lg mb-2">¥ 450</p>
                        <div class="flex items-center text-sm text-gray-500">
                            <i class="fas fa-location-dot mr-1"></i>
                            <span>艺术学院</span>
                        </div>
                    </div>
                </div>

                <!-- 商品卡片 5 -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-100 product-card">
                    <div class="aspect-square bg-gray-100 rounded-t-xl overflow-hidden">
                        <img src="https://ai-public.mastergo.com/ai/img_res/3e744d74b324f37eb7ef3fd59c91d20c.jpg" alt="自行车" class="w-full h-full object-cover">
                    </div>
                    <div class="p-4">
                        <h3 class="font-semibold text-gray-800 mb-2">蓝色山地车</h3>
                        <p class="text-primary font-bold text-lg mb-2">¥ 800</p>
                        <div class="flex items-center text-sm text-gray-500">
                            <i class="fas fa-location-dot mr-1"></i>
                            <span>体育学院</span>
                        </div>
                    </div>
                </div>

                <!-- 商品卡片 6 -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-100 product-card">
                    <div class="aspect-square bg-gray-100 rounded-t-xl overflow-hidden">
                        <img src="https://ai-public.mastergo.com/ai/img_res/8d6921da329db1084069ee3877997e2c.jpg" alt="吉他" class="w-full h-full object-cover">
                    </div>
                    <div class="p-4">
                        <h3 class="font-semibold text-gray-800 mb-2">民谣吉他</h3>
                        <p class="text-primary font-bold text-lg mb-2">¥ 680</p>
                        <div class="flex items-center text-sm text-gray-500">
                            <i class="fas fa-location-dot mr-1"></i>
                            <span>音乐学院</span>
                        </div>
                    </div>
                </div>

                <!-- 商品卡片 7 -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-100 product-card">
                    <div class="aspect-square bg-gray-100 rounded-t-xl overflow-hidden">
                        <img src="https://ai-public.mastergo.com/ai/img_res/8fd12130a926208a0423b6c3985ec5a5.jpg" alt="教材" class="w-full h-full object-cover">
                    </div>
                    <div class="p-4">
                        <h3 class="font-semibold text-gray-800 mb-2">高等数学教材</h3>
                        <p class="text-primary font-bold text-lg mb-2">¥ 45</p>
                        <div class="flex items-center text-sm text-gray-500">
                            <i class="fas fa-location-dot mr-1"></i>
                            <span>数学学院</span>
                        </div>
                    </div>
                </div>

                <!-- 商品卡片 8 -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-100 product-card">
                    <div class="aspect-square bg-gray-100 rounded-t-xl overflow-hidden">
                        <img src="https://ai-public.mastergo.com/ai/img_res/26416d64b1a9ed6da24f1f1410dc1c78.jpg" alt="运动鞋" class="w-full h-full object-cover">
                    </div>
                    <div class="p-4">
                        <h3 class="font-semibold text-gray-800 mb-2">白色运动鞋</h3>
                        <p class="text-primary font-bold text-lg mb-2">¥ 280</p>
                        <div class="flex items-center text-sm text-gray-500">
                            <i class="fas fa-location-dot mr-1"></i>
                            <span>体育学院</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 底部信息栏 -->
    <footer class="bg-gray-800 text-white py-12">
        <div class="max-w-7xl mx-auto px-4">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <div class="flex items-center mb-4">
                        <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                            <span class="text-white font-bold">华</span>
                        </div>
                        <span class="ml-2 text-lg font-['Pacifico']">logo</span>
                    </div>
                    <p class="text-gray-400 text-sm">华侨大学官方二手交易平台，安全便捷的校园交易社区。</p>
                </div>
                <div>
                    <h4 class="font-semibold mb-4">快速链接</h4>
                    <ul class="space-y-2 text-sm text-gray-400">
                        <li><a href="#" class="hover:text-white transition-colors">首页</a></li>
                        <li><a href="#" class="hover:text-white transition-colors">分类</a></li>
                        <li><a href="#" class="hover:text-white transition-colors">发布</a></li>
                        <li><a href="#" class="hover:text-white transition-colors">我的</a></li>
                    </ul>
                </div>
                <div>
                    <h4 class="font-semibold mb-4">帮助中心</h4>
                    <ul class="space-y-2 text-sm text-gray-400">
                        <li><a href="#" class="hover:text-white transition-colors">购买指南</a></li>
                        <li><a href="#" class="hover:text-white transition-colors">卖家指南</a></li>
                        <li><a href="#" class="hover:text-white transition-colors">安全交易</a></li>
                        <li><a href="#" class="hover:text-white transition-colors">客服支持</a></li>
                    </ul>
                </div>
                <div>
                    <h4 class="font-semibold mb-4">联系我们</h4>
                    <ul class="space-y-2 text-sm text-gray-400">
                        <li>电话：0592-1234567</li>
                        <li>邮箱：market@hqu.edu.cn</li>
                        <li>地址：福建省厦门市集美区集美大道668号</li>
                    </ul>
                </div>
            </div>
            <div class="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
                <p>&copy; 2024 华侨大学二手交易网. 保留所有权利.</p>
            </div>
        </div>
    </footer>
  </body>
</template>

<script setup>
// App component
</script>

<style scoped>
/* App styles */
</style>