<template>
	<div class="layout-menu-container">
		<ul class="layout-menu">
			<template v-for="(item, i) in model" :key="item.label || i">
				<li v-if="item.items" class="layout-menuitem-category">
					<div class="layout-menuitem-root-text" :aria-label="item.label">
						{{ item.label }}
					</div>
					<ul>
						<li v-for="(child, j) in item.items" :key="child.label || j">
							<router-link v-if="child.to" :to="child.to" custom
								v-slot="{ href, route, navigate, isActive, isExactActive }">
								<a :href="href" @click="onMenuItemClick($event, navigate)"
									:class="{ 'router-link-active': isActive, 'router-link-exact-active': isExactActive }"
									role="menuitem" class="p-ripple">
									<i :class="child.icon"></i>
									<span>{{ child.label }}</span>
								</a>
							</router-link>
							<a v-else :href="child.url" target="_blank" role="menuitem" class="p-ripple"
								@click="onMenuItemClick($event)">
								<i :class="child.icon"></i>
								<span>{{ child.label }}</span>
							</a>
						</li>
					</ul>
				</li>
			</template>
		</ul>

		<img :src="bannerImage" alt="Cabernet" class="loco-cabernet" />
	</div>
</template>

<script setup>
import { ref, computed, getCurrentInstance } from 'vue';

const { proxy } = getCurrentInstance();

const model = ref([
	{
		label: "DONESCO SRL",
		items: [
			{
				label: "Turno",
				icon: "pi pi-sign-in",
				to: "/",
			},
			{
				label: "Listar Ventas",
				icon: "pi pi-shopping-cart",
				to: "/listsales",
			},
			{
				label: "Listar Turnos",
				icon: "pi pi-fw pi-bars",
				to: "/list_turns",
			},
			/* {
				label: "Inventarios",
				icon: "pi pi-fw pi-align-center",
				to: "/inventarios",
			}, */
		],
	},
]);

const bannerImage = computed(() => {
	return proxy.$appState?.darkTheme ? '/layout/images/Logo.png' : '/layout/images/Logo.png';

	// return proxy.$appState?.darkTheme ? '/images/banner-primeblocks-dark.png' : '/images/banner-primeblocks.png';
});

const emit = defineEmits(['menuitem-click']);

const onMenuItemClick = (event, navigate) => {
	if (navigate) {
		navigate(event);
	}
	// Emit event to parent to handle menu closing (mobile)
	emit('menuitem-click', { item: {}, originalEvent: event });
};
</script>

<style scoped lang="scss">
.layout-menu {
	ul {
		a {
			padding: 0.5rem 1rem !important;
		}
	}
}

/* colocarle bordes */
.loco-cabernet {
	width: 200px;
	height: auto;
	border: 3px solid #5d5c5c;
	margin-top: 15px;
}
</style>